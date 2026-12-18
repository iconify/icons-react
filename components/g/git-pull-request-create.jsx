import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xmrm89bmm.css';
import '../../css/k/kseedsohe.css';
import '../../css/y/yoaru1vnr.css';
import '../../css/m/m01dq3bch.css';
import '../../css/y/yvs4kvb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xmrm89bmm"/><path class="kseedsohe"/><path class="yoaru1vnr"/><path class="m01dq3bch"/><path class="yvs4kvb7x"/></g>`,
		"fallback": "kubai-line:git-pull-request-create",
	});
}

export default Component;
