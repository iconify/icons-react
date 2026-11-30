import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/j/jafo0ybls.css';
import '../../css/k/ki3bjccrd.css';
import '../../css/t/tv_7xl73q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG3K6QpeSg" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="jafo0ybls"/></mask></defs><g mask="url(#SVG3K6QpeSg)"><path class="ki3bjccrd"/></g><path class="tv_7xl73q"/></g>`,
		"fallback": "kubai-line:messages",
	});
}

export default Component;
