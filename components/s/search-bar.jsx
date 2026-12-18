import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/s/s3smikb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><circle class="s3smikb3s"/><line x1="9.75" x2="11" y1="13.25" y2="14.5"/><line x1="14" x2="18" y1="12" y2="12"/></g>`,
		"fallback": "nodo:search-bar",
	});
}

export default Component;
