import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/je9ds__ta.css';
import '../../css/b/b0gx_qyvk.css';
import '../../css/q/qddlbr33o.css';
import '../../css/b/b13lzbbld.css';
import '../../css/y/yrw28xbaa.css';
import '../../css/x/xa6fqu-zf.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="je9ds__ta"/><path class="b0gx_qyvk"/><path class="qddlbr33o"/><path class="b13lzbbld"/><path class="yrw28xbaa"/><path class="xa6fqu-zf"/>`,
		"fallback": "devicon:openshift-wordmark",
	});
}

export default Component;
