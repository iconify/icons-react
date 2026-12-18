import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qk-wokznh.css';
import '../../css/a/a5ka7xbbt.css';
import '../../css/v/vzyywyb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qk-wokznh"/><line x1="9" x2="15" y1="16.5" y2="16.5"/><circle class="a5ka7xbbt"/><circle class="vzyywyb7q"/><line x1="3" x2="18.5" y1="10.5" y2="10.5"/><line x1="8" x2="8" y1="5.5" y2="10.5"/><line x1="13.5" x2="13.5" y1="5.5" y2="10.5"/></g>`,
		"fallback": "nodo:van",
	});
}

export default Component;
