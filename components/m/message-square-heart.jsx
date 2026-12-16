import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/br_q1mb5n.css';
import '../../css/d/dbkq9nbrm.css';
import '../../css/h/hlv4sl_6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="br_q1mb5n"/><path class="dbkq9nbrm"/><path class="hlv4sl_6g"/></g>`,
		"fallback": "withicons-bauhaus:message-square-heart",
	});
}

export default Component;
