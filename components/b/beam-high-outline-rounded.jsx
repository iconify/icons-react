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
		"content": `<style>.dedt74bty {
  fill: currentColor;
  d: path("M19 12q0-1.875-.387-3.75T17.575 5.2L5 9.7v4.6l12.575 4.5q.65-1.175 1.038-3.05T19 12m1.588 3.938q-.413 1.912-1.138 3.437q-.425.85-1.325 1.138t-1.8-.038l-12-4.3q-.6-.2-.963-.712T3 14.3V9.7q0-.65.363-1.162t.962-.713l12-4.3q.9-.325 1.788-.025t1.337 1.125q.725 1.525 1.138 3.438T21 12t-.413 3.938M5 9.7V8.475V14.3z");
}
</style><path class="dedt74bty"/>`,
		"fallback": "material-symbols:beam-high-outline-rounded",
	});
}

export default Component;
