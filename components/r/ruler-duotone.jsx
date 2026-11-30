import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vv-9tjurc.css';
import '../../css/b/bgf5kmbmm.css';
import '../../css/p/p_dzlwb1b.css';
import '../../css/a/a2vz9wcor.css';
import '../../css/t/t3502gnas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vv-9tjurc"/><path class="vv-9tjurc"/><path class="bgf5kmbmm"/><path class="p_dzlwb1b"/><path class="a2vz9wcor"/><path class="t3502gnas"/></g>`,
		"fallback": "kineticons:ruler-duotone",
	});
}

export default Component;
