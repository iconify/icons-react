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
		"content": `<style>.nb3hhqpzb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19 24a3 3 0 1 1-6 0a3 3 0 0 1 6 0m16 0a3 3 0 1 1-6 0a3 3 0 0 1 6 0m-18.72-3h16M32 27H16m0-6v.75m2.6.75l-.65.375m.65 2.625l-.65-.375M16 27v-.75m-2.6-.75l.65-.375M13.4 22.5l.65.375M32 21v.75m2.6.75l-.65.375m.65 2.625l-.65-.375M32 27v-.75m-2.6-.75l.65-.375M29.4 22.5l.65.375M4.504 35.5c0 1.662 1.338 3 3 3m0 0h2.782");
}

.pn-s91opp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.996 40h28l-2-7s-.25-1-1.25-1h-21.5c-1 0-1.25 1-1.25 1zM40.5 39h-2.786M7.496 10h33c.554 0 1 .446 1 1v17c0 .554-.446 1-1 1h-33c-.554 0-1-.446-1-1V11c0-.554.446-1 1-1");
}

.vom3y6bll {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 36V11c0-1.662 1.338-3 3-3h33c1.662 0 3 1.338 3 3v25c0 1.662-1.338 3-3 3");
}
</style><path class="vom3y6bll"/><path class="pn-s91opp"/><path class="nb3hhqpzb"/>`,
		"fallback": "arcticons:copyparty-alt",
	});
}

export default Component;
