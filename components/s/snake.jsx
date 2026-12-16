import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w_-kamd2p.css';
import '../../css/c/cr7vx_bsf.css';
import '../../css/h/hy0cu_rbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w_-kamd2p wm-k"/><path class="cr7vx_bsf wm-k"/><path class="hy0cu_rbb wm-k"/>`,
		"fallback": "withicons-bauhaus:snake",
	});
}

export default Component;
