import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bedzedbxl.css';
import '../../css/m/mhd8bbcpk.css';
import '../../css/z/zh-j8upro.css';
import '../../css/k/ktghfzbgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bedzedbxl"/><path class="mhd8bbcpk"/><path class="zh-j8upro"/><path class="ktghfzbgf"/></g>`,
		"fallback": "kubai-line:hotel",
	});
}

export default Component;
