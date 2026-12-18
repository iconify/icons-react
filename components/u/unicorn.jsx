import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-kfg9muy.css';
import '../../css/r/r3m8dta_z.css';
import '../../css/f/fyhrnbgdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u-kfg9muy"/><path class="r3m8dta_z"/><circle class="fyhrnbgdw"/></g>`,
		"fallback": "nodo:unicorn",
	});
}

export default Component;
