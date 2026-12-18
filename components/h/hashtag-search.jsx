import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzuevkb3r.css';
import '../../css/a/ajd5b9ygu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="10" x2="8" y1="3.5" y2="20.5"/><path class="gzuevkb3r"/><line x1="4.5" x2="20.5" y1="9" y2="9"/><path class="ajd5b9ygu"/></g>`,
		"fallback": "nodo:hashtag-search",
	});
}

export default Component;
