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
		"content": `<style>.c4v7_7tbg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.93 19l-.034 2.895l-2.895.034L21.024 24l-2.023 2.071l2.895.034L21.93 29l2.071-2.023L26.072 29l.034-2.895L29 26.07L26.977 24L29 21.928l-2.895-.034L26.072 19l-2.071 2.023z");
}

.wurfnrbir {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 40l-4.745-4.543l-6.568-.143l-.142-6.568L8 24.001l4.544-4.745l.142-6.568l6.568-.142L24 8.002l4.745 4.544l6.568.142l.142 6.568L40 24.001l-4.544 4.745l-.142 6.568l-6.568.143z");
}

.x8x5mxbxv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 44.5l-6.08-5.821l-8.416-.183l-.182-8.416L3.5 24l5.822-6.08l.182-8.416l8.416-.182L24 3.5l6.08 5.822l8.416.182l.182 8.416L44.5 24l-5.822 6.08l-.182 8.416l-8.416.182z");
}

.z8b8a5b8v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.76 12.5l.077 6.659l6.658.077L30.841 24l4.654 4.763l-6.658.077l-.077 6.658l-4.763-4.654l-4.763 4.654l-.078-6.658l-6.658-.077L17.152 24l-4.654-4.763l6.658-.078l.078-6.658l4.763 4.654z");
}
</style><path class="x8x5mxbxv"/><path class="wurfnrbir"/><path class="z8b8a5b8v"/><path class="c4v7_7tbg"/>`,
		"fallback": "arcticons:mitra",
	});
}

export default Component;
