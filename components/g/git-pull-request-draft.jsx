import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xmrm89bmm.css';
import '../../css/y/yoaru1vnr.css';
import '../../css/m/m01dq3bch.css';
import '../../css/s/s8x12pdry.css';
import '../../css/d/d4bilpbyw.css';
import '../../css/g/g9b87cb4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xmrm89bmm"/><path class="yoaru1vnr"/><path class="m01dq3bch"/><path class="s8x12pdry"/><path class="d4bilpbyw"/><path class="g9b87cb4n"/></g>`,
		"fallback": "kubai-line:git-pull-request-draft",
	});
}

export default Component;
