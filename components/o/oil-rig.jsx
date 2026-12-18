import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj19nrb9u.css';
import '../../css/f/f5sqx7b-z.css';
import '../../css/f/fvr2me3cs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dj19nrb9u"/><path class="f5sqx7b-z"/><line x1="10.24" x2="13.76" y1="8.5" y2="8.5"/><line x1="5.5" x2="5.5" y1="15" y2="18.5"/><line x1="18.5" x2="18.5" y1="15" y2="18.5"/><path class="fvr2me3cs"/></g>`,
		"fallback": "nodo:oil-rig",
	});
}

export default Component;
