import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_ym74azw.css';
import '../../css/y/ygsmcy3pe.css';
import '../../css/r/r181tcznx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v_ym74azw"/><path class="ygsmcy3pe"/><path class="r181tcznx"/></g>`,
		"fallback": "kubai-line:unfold-vertical",
	});
}

export default Component;
