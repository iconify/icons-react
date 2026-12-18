import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/pdsd22bma.css';
import '../../css/r/rv66l023t.css';
import '../../css/v/v-l30lnlu.css';
import '../../css/b/b4m72db6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="pdsd22bma"/><path class="rv66l023t"/><path class="v-l30lnlu"/><path class="b4m72db6i"/></g>`,
		"fallback": "biskit:file-image",
	});
}

export default Component;
