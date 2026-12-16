import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/xiky4y9we.css';
import '../../css/c/ck3f-9b-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="xiky4y9we"/><path class="ck3f-9b-y wm-a"/></g>`,
		"fallback": "withicons:bring-to-front-solid",
	});
}

export default Component;
