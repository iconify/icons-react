import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o3ts4swqv.css';
import '../../css/l/l_jiydbvr.css';
import '../../css/s/s-7no5gzf.css';
import '../../css/i/ibmc5ibss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o3ts4swqv"/><path class="l_jiydbvr"/><path class="s-7no5gzf"/><path class="ibmc5ibss"/></g>`,
		"fallback": "kubai-line:align-horizontal-distribute-center",
	});
}

export default Component;
