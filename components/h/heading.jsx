import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/a/an-4ncc7w.css';
import '../../css/j/j7-wdkbgd.css';
import '../../css/z/z8mprxbxy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="an-4ncc7w"/><path transform="translate(-.664 -.664)scale(1.083)" class="j7-wdkbgd"/><path transform="translate(-.664 -.664)scale(1.083)" class="z8mprxbxy"/></g>`,
		"fallback": "kubai-duotone:heading",
	});
}

export default Component;
