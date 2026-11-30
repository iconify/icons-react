import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mdjo0mb2t.css';
import '../../css/f/f0ibao7yj.css';
import '../../css/k/k9-y07bvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mdjo0mb2t"/><path class="f0ibao7yj"/><path class="k9-y07bvj"/><path class="mdjo0mb2t"/></g>`,
		"fallback": "kineticons:mails-duotone",
	});
}

export default Component;
