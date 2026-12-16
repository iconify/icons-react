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
		"content": `<style>.u621iyb6f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m19.611 17.274l-9.99 17.415l-2.332-3.978l2.69-4.664l-5.345-.014l-1.14-1.988l1.164-2.034l7.609.024L15 17.29m5.373 13.905zh19.971l-2.257 4.023l-5.358-.015l2.66 4.668l-1.14 1.987l-2.331.002l-3.785-6.645l-5.45-.012m9.313-11.642zl-9.98-17.417l4.589-.044l2.666 4.678l2.685-4.653l2.28.001l1.168 2.03l-3.825 6.622l2.716 4.757M16.014 24.44zl9.98 17.416l-4.588.043l-2.666-4.677l-2.685 4.653l-2.28-.001l-1.168-2.03l3.825-6.622l-2.716-4.757m13.893-11.7zH7.638l2.257-4.022l5.358.015l-2.66-4.667l1.14-1.987l2.331-.004l3.784 6.646l5.45.011m3.092 17.97l9.99-17.416l2.332 3.98l-2.692 4.662l5.346.014l1.14 1.99l-1.164 2.033l-7.609-.024l-2.735 4.745");
}
</style><path class="u621iyb6f"/>`,
		"fallback": "arcticons:nixos",
	});
}

export default Component;
