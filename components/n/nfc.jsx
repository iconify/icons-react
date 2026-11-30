import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qxz9d4b-m.css';
import '../../css/o/oh_zlebuv.css';
import '../../css/b/bru5dhhqk.css';
import '../../css/z/zmxrm5b5p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="qxz9d4b-m"/><path transform="translate(-.664 -.664)scale(1.083)" class="oh_zlebuv"/><path transform="translate(-.664 -.664)scale(1.083)" class="bru5dhhqk"/><path transform="translate(-.664 -.664)scale(1.083)" class="zmxrm5b5p"/></g>`,
		"fallback": "kubai-duotone:nfc",
	});
}

export default Component;
