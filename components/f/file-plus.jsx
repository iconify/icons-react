import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vvyoxxb8g.css';
import '../../css/v/vft0ptgll.css';
import '../../css/o/owflafbyb.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vvyoxxb8g"/><path class="vft0ptgll"/><path class="owflafbyb"/><path class="idia3yrow"/></g>`,
		"fallback": "kubai-line:file-plus",
	});
}

export default Component;
