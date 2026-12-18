import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f68-5xb0r.css';
import '../../css/i/is0c36a9d.css';
import '../../css/v/vhzbahb6n.css';
import '../../css/d/drky1jbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f68-5xb0r"/><path class="is0c36a9d"/><path class="vhzbahb6n"/><path class="drky1jbfj"/></g>`,
		"fallback": "kubai-line:sticker",
	});
}

export default Component;
