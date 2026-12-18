import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uorc9jb8a.css';
import '../../css/a/aehp009iq.css';
import '../../css/m/ma0qg6b7n.css';
import '../../css/v/vpt7cpbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="uorc9jb8a"/><rect class="aehp009iq"/><rect class="ma0qg6b7n"/><rect class="vpt7cpbls"/><line x1="2.75" x2="10.25" y1="11.5" y2="11.5"/><line x1="13.75" x2="21.25" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:twin-beds",
	});
}

export default Component;
