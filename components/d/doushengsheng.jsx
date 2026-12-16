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
		"content": `<style>.ceserwb5x {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.384 17.78c-1.344 3.836-5.176 4.716-9.892 5.795m5.678-6.749v5.044m4.364 9.681l-8.697 1.057l.09-6.477c3.563-1.63 7.114-2.504 8.338-1.806c.868.494.588 2.34.269 7.226m-8.458-3.511l8.518-1.5m-8.638 3.682l8.638-1.296M4.951 12.694l-1.099 6.59m3.297.761l7.523-5.492");
}

.m4j85gq8j {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.69 20.965c-1.344 3.362-5.177 4.133-9.892 5.079m5.678-5.915v4.421m4.364 8.484l-8.698.926l.09-5.676c3.564-1.428 7.114-2.194 8.339-1.583c.868.434.587 2.051.269 6.333m-8.458-3.077l8.517-1.314m-8.637 3.227l8.637-1.136m6.253-12.886c-.555 1.567-1.339 2.28-2.421 2.659m8.697-4.295c.272 1.041 1.067 1.93 2.72 1.807");
}

.xsrz-zzke {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m10.234 32.255l6.34-1.521m-1.902-7.689V34.79M7.107 24.692v8.365c0 2.042-1.503 2.576-2.536 2.07m.359-7.5l3.467-.777M4.81 31.72l3.736-1.105m1.614-2.194c.576.015 1.605.053 2.391-.09m-2.379-3.194c.965.003 1.69-.015 2.45-.17m8.836-3.942c-.555 1.373-1.34 1.999-2.421 2.33m8.697-3.764c.272.913 1.066 1.692 2.72 1.583");
}
</style><path class="xsrz-zzke"/><path class="m4j85gq8j"/><path class="ceserwb5x"/>`,
		"fallback": "arcticons:doushengsheng",
	});
}

export default Component;
