import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uvf-wjb0k.css';
import '../../css/g/gnbp4obbu.css';
import '../../css/e/eqmvvmb0q.css';
import '../../css/s/s3r2phbaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="uvf-wjb0k wm-shadow"/><path class="gnbp4obbu"/><path class="eqmvvmb0q"/><path class="s3r2phbaf"/></g>`,
		"fallback": "withicons-retro:volcano",
	});
}

export default Component;
