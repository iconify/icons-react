import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nrpqmrc7u.css';
import '../../css/w/wo9keobyf.css';
import '../../css/u/u_szf_rdf.css';
import '../../css/v/vzrum5m6a.css';
import '../../css/b/b888a9e5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nrpqmrc7u"/><line x1="8" x2="16" y1="5.25" y2="5.25"/><circle class="wo9keobyf"/><circle class="u_szf_rdf"/><circle class="vzrum5m6a"/><circle class="b888a9e5k"/></g>`,
		"fallback": "nodo:pet-bowl",
	});
}

export default Component;
