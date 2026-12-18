import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/afmpz2blu.css';
import '../../css/e/e6rbn3bdd.css';
import '../../css/n/n6wyu0tms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="afmpz2blu"/><circle class="e6rbn3bdd"/><path class="n6wyu0tms"/></g>`,
		"fallback": "nodo:seahorse",
	});
}

export default Component;
