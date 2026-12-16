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
		"content": `<style>.camc2abwb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.803 12.551C8.73 10.443 10.376 8.5 12.601 8.5h22.8c2.225 0 3.871 1.944 3.798 4.051c-.07 2.025.021 4.647.683 6.786c.664 2.145 1.783 3.988 3.617 4.163v1c-1.833.174-2.953 2.018-3.617 4.163c-.662 2.138-.754 4.761-.683 6.786c.074 2.108-1.573 4.051-3.798 4.051h-22.8c-2.225 0-3.87-1.944-3.798-4.051c.07-2.025-.021-4.647-.683-6.786c-.663-2.145-1.786-3.989-3.619-4.163v-1c1.833-.174 2.956-2.018 3.62-4.163c.661-2.138.753-4.761.682-6.786");
}

.z_22v7ayc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.801 24.001c2.21 0 4.5 1.791 4.5 4s-1.79 4-4 4h-6.6v-16h6.1c2.21 0 3.5 1.791 3.5 4s-1.29 4-3.5 4m.5 0h-6.6");
}
</style><path class="camc2abwb"/><path class="z_22v7ayc"/>`,
		"fallback": "arcticons:bootstrap",
	});
}

export default Component;
