import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vrru0qblr.css';
import '../../css/n/nvtsoqs8e.css';
import '../../css/b/bk28k-boz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vrru0qblr"/><path class="nvtsoqs8e"/><path class="bk28k-boz"/></g>`,
		"fallback": "kubai-line:shield-alert",
	});
}

export default Component;
