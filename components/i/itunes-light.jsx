import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8b_qy-lb.css';
import '../../css/g/gnhodvpuw.css';
import '../../css/c/cv93njbqw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b8b_qy-lb"/><path class="gnhodvpuw"/><path class="cv93njbqw"/>`,
		"fallback": "selfhst:itunes-light",
	});
}

export default Component;
