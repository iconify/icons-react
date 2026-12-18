import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l67ypjbpo.css';
import '../../css/c/cptp2wbzn.css';
import '../../css/m/mqhng1xqf.css';
import '../../css/s/s6c3d3bib.css';
import '../../css/z/z0syp_b5r.css';
import '../../css/k/k9192-bjv.css';
import '../../css/e/e6vbjoboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l67ypjbpo"/><path class="cptp2wbzn"/><path class="mqhng1xqf"/><path class="s6c3d3bib"/><path class="z0syp_b5r"/><path class="k9192-bjv"/><path class="e6vbjoboe"/>`,
		"fallback": "pikaicons:cloud-rain-solid",
	});
}

export default Component;
