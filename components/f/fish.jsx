import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/z/zczna5b9p.css';
import '../../css/c/cbqlyac2r.css';
import '../../css/b/bxrfhtbqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="zczna5b9p"/><path class="cbqlyac2r"/><path class="bxrfhtbqm"/></g>`,
		"fallback": "biskit:fish",
	});
}

export default Component;
