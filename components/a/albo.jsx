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
		"content": `<style>.kt7u2wkvx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.047 10.643C5.755 13.35 6.492 43.089 13.884 42.49s7.12-12.598 15.326-12.337c6.848.217 7.094 7.948 9.783 7.5c4.239-.707.489-29.348-5-31.522c-5.49-2.174-21.577 1.739-24.946 4.51");
}

.wotz4hboy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.092 17.932a6 6 0 0 1 1.06-.038c1.589.09-1.15-3.464-4.369-2.727c-2.998.698-6.177 4.575-3.515 4.91c.504.065 1.964-.658 3.657-1.292a1.7 1.7 0 0 1-.142-.685c0-.917.75-1.654 1.667-1.654c.866 0 1.577.646 1.642 1.486m10.041-2.196c1.305.077 1.59.284 1.563-.246c-.039-.685-.891-2.442-3.657-2.068c-2.778.362-3.295 1.603-3.14 2.585c.13.788.736.336 2.042-.013a1.65 1.65 0 0 1 1.628-1.344c.71 0 1.318.452 1.564 1.085");
}
</style><path class="kt7u2wkvx"/><path class="wotz4hboy"/>`,
		"fallback": "arcticons:albo",
	});
}

export default Component;
