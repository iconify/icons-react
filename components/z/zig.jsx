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
		"content": `<style>.kiecdcc-s {
  d: path("M25.588 17.373h-11.16l4.842-5.609h10.97m-7.792 18.609h11.12l-4.843 5.607h-10.97");
}

.piwswgbjt {
  d: path("m16.228 11.763l-4.589 5.607h-1.53v13h1.794L7.06 35.979H4.503v-24.22z");
}

.rq9v1cotj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m30.238 11.763l12.49-5.608l-20.28 24.22m-4.698 5.608L5.26 41.846l20.32-24.47m17.918-5.613v24.22h-11.98l4.843-5.608h1.53v-12.75h-1.795l4.843-5.863z");
}

.y9tr6bcfx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><g class="y9tr6bcfx"><path class="piwswgbjt"/><path class="kiecdcc-s"/></g><path class="rq9v1cotj"/>`,
		"fallback": "arcticons:zig",
	});
}

export default Component;
