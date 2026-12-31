import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flen3tbdj.css';
import '../../css/l/lyxymkb3d.css';
import '../../css/s/s_wp055nf.css';
import '../../css/x/xenr55hzn.css';
import '../../css/u/up-zrv5cu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="flen3tbdj"><circle class="lyxymkb3d"/><circle class="s_wp055nf"/><circle class="xenr55hzn"/><path class="up-zrv5cu"/></g>`,
		"fallback": "codex:git-pull-request",
	});
}

export default Component;
