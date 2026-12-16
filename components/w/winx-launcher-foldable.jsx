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
		"content": `<style>.noa28jb1b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.109 11.66v24.683m-2.991-26.179l-8.22-2.774C8.249 6.495 5.5 8.467 5.5 11.265v25.473c0 2.798 2.747 4.77 5.399 3.875l8.22-2.774a1.62 1.62 0 0 0 1.1-1.532v-24.61c0-.695-.443-1.311-1.1-1.533m23.381 2.18v10.764c0 2.4-1.946 4.346-4.346 4.346H25.43c-.79 0-1.43-.64-1.43-1.431V11.779c0-.739.492-1.377 1.193-1.568l10.763-2.889c3.3-.884 6.544 1.604 6.544 5.022M40.992 29.75c.833 0 1.508.676 1.508 1.508v4.398c0 3.418-3.244 5.906-6.544 5.022l-10.763-2.89A1.62 1.62 0 0 1 24 36.232v-5.05c0-.79.641-1.43 1.432-1.43z");
}
</style><path class="noa28jb1b"/>`,
		"fallback": "arcticons:winx-launcher-foldable",
	});
}

export default Component;
