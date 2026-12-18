import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bi77915ll.css';
import '../../css/e/ejmel3lck.css';
import '../../css/g/gqi_96bmp.css';
import '../../css/n/nyo6ik1_y.css';
import '../../css/y/yur_-rb-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bi77915ll"/><circle class="ejmel3lck"/><circle class="gqi_96bmp"/><circle class="nyo6ik1_y"/><circle class="yur_-rb-i"/></g>`,
		"fallback": "nodo:conference-phone",
	});
}

export default Component;
