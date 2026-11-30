import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/auadx5b8z.css';
import '../../css/z/zd8qljh4r.css';
import '../../css/c/ctq-bk79o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="auadx5b8z"/><path class="zd8qljh4r"/><path class="ctq-bk79o"/></g>`,
		"fallback": "kubai-line:oil-can",
	});
}

export default Component;
