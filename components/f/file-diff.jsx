import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/r/rwja3hbip.css';
import '../../css/b/bp6onpbqj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k9uuk5biv"/><path class="rwja3hbip"/><path class="bp6onpbqj"/></g>`,
		"fallback": "kubai-duotone:file-diff",
	});
}

export default Component;
