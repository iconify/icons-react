import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k5p6wwboz.css';
import '../../css/y/yq-6qdbml.css';
import '../../css/s/smei5ppqj.css';
import '../../css/m/me2erhb2z.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k5p6wwboz"/><path class="yq-6qdbml"/><path class="smei5ppqj"/><path class="me2erhb2z"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar-outline",
	});
}

export default Component;
