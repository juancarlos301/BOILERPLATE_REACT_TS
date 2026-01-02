import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import "./Common.css";
import { Autocomplete, Box, Checkbox, FormControlLabel } from "@mui/material";

type CommonFormProps = {
  data: {
    type: "input" | "select" | "autocomplete" | "checkbox";
    accept?: string;
    label: string;
    value: string | number | boolean;
    name: string;
    options?: { name: string; value: string }[];
    defaultPlaceholder?: string;
    autocompleteValue?: { name: string; value: string };
    dontShow?: boolean;
  }[];
  handleChange?: (value: string | number | boolean, name: string) => void;
};

export const CommonForm = ({
  data,
  handleChange = () => {},
}: CommonFormProps) => {
  return (
    <div className="container-form-flex">
      <form>
        {data.map((item, index) => {
          if (item.type === "input" && !item.dontShow) {
            return (
              <div key={index} className="container-form-item futuristic-input">
                <TextField
                  id={`input-${item.name}`}
                  label={item.label}
                  variant="outlined"
                  value={item.value}
                  onChange={(e) => handleChange(e.target.value, item.name)}
                  type={item.accept ? item.accept : "text"}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "var(--medium-gray)",
                      },
                      "&:hover fieldset": {
                        borderColor: "var(--primary-purple)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "var(--primary-purple)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "var(--text-white)",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "var(--primary-purple)",
                    },
                    "& .MuiInputBase-input": {
                      color: "var(--text-white)",
                    },
                  }}
                />
              </div>
            );
          } else if (item.type === "select" && !item.dontShow) {
            return (
              <div
                key={index}
                className="container-form-item futuristic-select"
              >
                <FormControl variant="outlined" fullWidth>
                  <InputLabel
                    id={`select-${item.name}-label`}
                    sx={{
                      color: "var(--text-white)",
                      "&.Mui-focused": {
                        color: "var(--primary-purple)",
                      },
                    }}
                  >
                    {item.label}
                  </InputLabel>
                  <Select
                    labelId={`select-${item.name}-label`}
                    id={`select-${item.name}`}
                    value={item.value}
                    label={item.label}
                    variant="outlined"
                    onChange={(e) => handleChange(e.target.value, item.name)}
                    sx={{
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "var(--medium-gray)",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "var(--primary-purple)",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "var(--primary-purple)",
                      },
                      "& .MuiSelect-icon": {
                        color: "var(--text-white)",
                      },
                      "& .MuiSelect-select": {
                        color: "var(--text-white)",
                      },
                    }}
                  >
                    <MenuItem value="">
                      <em>{item.defaultPlaceholder || "Select a Value"}</em>
                    </MenuItem>
                    {item.options?.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
            );
          } else if (item.type === "autocomplete" && !item.dontShow) {
            return (
              <div
                key={index}
                className="container-form-item futuristic-autocomplete"
              >
                <Autocomplete
                  id={`autocomplete-${item.name}`}
                  sx={{ width: "100%" }}
                  value={item.autocompleteValue}
                  options={item?.options || []}
                  onChange={(e, newValue) =>
                    handleChange(newValue?.value || "", item.name)
                  }
                  autoHighlight
                  getOptionLabel={(option) => option.name}
                  renderOption={(props, option) => {
                    const { key, ...optionProps } = props;
                    return (
                      <Box
                        key={key}
                        component="li"
                        sx={{
                          "& > img": { mr: 2, flexShrink: 0 },
                          color: "var(--text-white)",
                          backgroundColor: "var(--dark-gray)",
                          "&:hover": {
                            backgroundColor: "var(--glass-bg)",
                          },
                        }}
                        {...optionProps}
                      >
                        {option.name}
                      </Box>
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={item.label}
                      variant="outlined"
                      slotProps={{
                        htmlInput: {
                          ...params.inputProps,
                          autoComplete: "new-password",
                        },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "var(--medium-gray)",
                          },
                          "&:hover fieldset": {
                            borderColor: "var(--primary-purple)",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "var(--primary-purple)",
                          },
                        },
                        "& .MuiInputLabel-root": {
                          color: "var(--text-white)",
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: "var(--primary-purple)",
                        },
                        "& .MuiInputBase-input": {
                          color: "var(--text-white)",
                        },
                        "& .MuiChip-root": {
                          color: "var(--text-white)",
                          backgroundColor: "var(--primary-purple)",
                        },
                        "& .MuiAutocomplete-endAdornment .MuiSvgIcon-root": {
                          color: "var(--text-white)",
                        },
                      }}
                    />
                  )}
                />
              </div>
            );
          } else if (item.type === "checkbox" && !item.dontShow) {
            return (
              <div
                key={index}
                className="container-form-item futuristic-checkbox"
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={!!item.value}
                      onChange={(e) =>
                        handleChange(e.target.checked, item.name)
                      }
                      sx={{
                        color: "var(--text-white)",
                        "&.Mui-checked": {
                          color: "var(--primary-purple)",
                        },
                        "&:hover": {
                          color: "var(--primary-purple)",
                        },
                      }}
                    />
                  }
                  label={item.label}
                  sx={{
                    color: "var(--text-white)",
                    "& .MuiFormControlLabel-label": {
                      color: "var(--text-white)",
                      fontWeight: 500,
                    },
                  }}
                />
              </div>
            );
          }
          return null;
        })}
      </form>
    </div>
  );
};
