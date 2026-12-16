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
		"content": `<style>.ld16szbuv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.526 24.38c-.019-.124-.019-.247-.019-.38A6.49 6.49 0 0 1 24 17.507c1.215 0 2.354.332 3.322.912l6.018-3.664A13.1 13.1 0 0 0 24 10.853c-7.262 0-13.147 5.885-13.147 13.147c0 1.414.228 2.772.636 4.053zl6.702-4.072c1.338-.826 3.094-.39 3.91.949a2.85 2.85 0 0 1-.949 3.91l-6.872 4.187l-5.933 3.607A13.08 13.08 0 0 0 24 37.147c7.262 0 13.147-5.885 13.147-13.147c0-1.547-.266-3.037-.77-4.423l-5.941 3.616c.038.266.057.532.057.807A6.49 6.49 0 0 1 24 30.493a6.46 6.46 0 0 1-3.683-1.14");
}

.sx5zlybmf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5C12.125 2.5 2.5 12.125 2.5 24S12.125 45.5 24 45.5S45.5 35.875 45.5 24S35.875 2.5 24 2.5");
}

.x5ha0r0wp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M2.868 19.978a4.22 4.22 0 1 0 8.422.551M33.823 32.72a4.188 4.188 0 0 0 5.922 5.922");
}
</style><path class="sx5zlybmf"/><path class="ld16szbuv"/><path class="x5ha0r0wp"/>`,
		"fallback": "arcticons:equidroid",
	});
}

export default Component;
