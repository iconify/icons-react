import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ade8w5b3v {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.98 12.44c-.935 1.378-2.099 2.748-3.513 3.78m3.027 1.16c-.769 1.626-1.957 3.046-2.972 3.977m4.603-7.201h8.703m-6.351-2.359v4.578m4-4.578v4.578m-5.607 9.103v-7.38h7.27v7.38m-7.215-4.11h7.16m-3.58-3.153v6.306m3.635.117h-7.27M12.214 42.5a1.813 4.89 0 0 1-.027-.828A1.813 4.89 0 0 1 14 36.782a1.813 4.89 0 0 1 1.813 4.89a1.813 4.89 0 0 1-.027.828");
}

.cmprjqbiy {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.091 39.902c-.281 0-.596.315-.596.596v.246L24 42.249l1.505-1.505v-.246c0-.28-.315-.596-.596-.596zM10.156 13.156h11.688m-5.844 0c.17 6.77-1.05 9.735-6.437 12.188m-.071-7.246h13.016");
}

.em7rk7bfu {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.078 42.5a5.964 6.309 0 0 1-.042-.748A5.964 6.309 0 0 1 34 35.444a5.964 6.309 0 0 1 5.964 6.308a5.964 6.309 0 0 1-.018.48M5.5 31.176a4.17 4.17 0 0 1 3.857-2.582c1.152 0 2.262.806 3.013 1.565l2.693 2.722c.803.812 1.762 1.369 2.904 1.369h12.066c1.142 0 2.101-.557 2.904-1.369l2.693-2.722c.751-.759 1.86-1.565 3.013-1.565c1.69 0 3.213 1.02 3.857 2.582");
}

.vv7y_zi1c {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.054 42.232a5.964 6.309 0 0 1-.018-.48A5.964 6.309 0 0 1 14 35.444a5.964 6.309 0 0 1 5.964 6.308a5.964 6.309 0 0 1-.042.748m12.292 0a1.813 4.89 0 0 1-.026-.828A1.813 4.89 0 0 1 34 36.782a1.813 4.89 0 0 1 1.813 4.89a1.813 4.89 0 0 1-.027.828");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.zhxvfjr0p {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.694 25.323c-2.717-.842-5.904-3.589-6.794-8.401m10.118-4.58c2.368 2.458 2.75 5.718 2.701 8.103c-.026 1.244-.135 2.961-.443 3.858c-.373 1.088-.925.993-2.268.987");
}
</style><path class="wxkc7kbcl"/><path class="cmprjqbiy"/><path class="zhxvfjr0p"/><path class="ade8w5b3v"/><path class="vv7y_zi1c"/><path class="em7rk7bfu"/>`,
		"fallback": "arcticons:tmall",
	});
}

export default Component;
