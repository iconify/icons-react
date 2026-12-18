import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/z/z4y3rhb4j.css';
import '../../css/d/dbt38gwdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="z4y3rhb4j"/><path class="dbt38gwdt"/></g>`,
		"fallback": "kubai-line:file-music",
	});
}

export default Component;
