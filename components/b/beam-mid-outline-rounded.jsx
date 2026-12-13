import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.zlqhxtrmc {
  fill: currentColor;
  d: path("M19 12q0-1.402-.161-2.506t-.398-1.94q-.077-.27-.318-.404q-.24-.135-.51-.077L5.5 9.479q-.212.038-.356.221T5 10.094v3.793q0 .211.144.394t.356.221l12.114 2.406q.269.057.509-.077q.24-.135.318-.404q.236-.836.398-1.93T19 12m1 0q0 1.306-.153 2.448q-.153 1.143-.432 2.168q-.192.696-.81 1.04t-1.32.21L5.292 15.477q-.565-.125-.928-.562T4 13.887v-3.793q0-.59.364-1.028t.928-.562l11.974-2.388q.701-.137 1.317.211q.615.348.833 1.039q.273 1.019.428 2.168Q20 10.683 20 12M5 9.479v5.023z");
}
</style><path class="zlqhxtrmc"/>`,
		"fallback": "material-symbols-light:beam-mid-outline-rounded",
	});
}

export default Component;
