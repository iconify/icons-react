import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntpd7fc4k.css';
import '../../css/q/qtwgzldcr.css';
import '../../css/s/sk4qikmgr.css';
import '../../css/z/z-l10bb-g.css';
import '../../css/d/d0pghrbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ntpd7fc4k"/><circle class="qtwgzldcr"/><circle class="sk4qikmgr"/><circle class="z-l10bb-g"/><path class="d0pghrbaw"/></g>`,
		"fallback": "nodo:moon-phases",
	});
}

export default Component;
