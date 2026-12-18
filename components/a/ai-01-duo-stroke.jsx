import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/x/xvakonb3y.css';
import '../../css/m/mccwwxbda.css';
import '../../css/l/lli7w9qnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="xvakonb3y"/><path class="mccwwxbda"/></g><path class="lli7w9qnc"/>`,
		"fallback": "pikaicons:ai-01-duo-stroke",
	});
}

export default Component;
