import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/q/qqw6djbah.css';
import '../../css/t/tvx0wjyji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="qqw6djbah"/><path class="tvx0wjyji"/></g>`,
		"fallback": "kubai-line:traffic-cone",
	});
}

export default Component;
