import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bnwk8ub_z.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/o/o5dlfibfx.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bnwk8ub_z"/><path class="yisdr-bxs"/><path class="o5dlfibfx"/><path class="idia3yrow"/></g>`,
		"fallback": "kubai-line:database-plus",
	});
}

export default Component;
