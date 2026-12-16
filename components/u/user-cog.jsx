import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vvoy_2top.css';
import '../../css/j/jbx8ahbdi.css';
import '../../css/h/habr9p2un.css';
import '../../css/q/qevv1xbzz.css';
import '../../css/x/xnx5tk3id.css';
import '../../css/b/blawizb7e.css';
import '../../css/e/evjjbybyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vvoy_2top"/><path class="jbx8ahbdi wm-s"/><path class="habr9p2un wm-shine"/><path class="qevv1xbzz wm-k"/><path class="wm-s xnx5tk3id"/><path class="blawizb7e"/><path class="evjjbybyb"/></g>`,
		"fallback": "withicons-kawaii:user-cog",
	});
}

export default Component;
