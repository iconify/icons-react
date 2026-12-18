import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/az-uvcbva.css';
import '../../css/y/ygvbsv--n.css';
import '../../css/k/kikpvr41r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="az-uvcbva"/><rect class="ygvbsv--n"/><path class="kikpvr41r"/><line x1="13.25" x2="13.75" y1="14.5" y2="14.5"/><line x1="15.75" x2="16.25" y1="14.5" y2="14.5"/><line x1="18.25" x2="18.75" y1="14.5" y2="14.5"/><line x1="13.25" x2="13.75" y1="12" y2="12"/><line x1="15.75" x2="16.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:film-roll",
	});
}

export default Component;
