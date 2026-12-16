import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vxbzxrbzv.css';
import '../../css/j/jg2phknxd.css';
import '../../css/c/cd7ilpydv.css';
import '../../css/e/ej6gyqbig.css';
import '../../css/t/tcb1azdwy.css';
import '../../css/v/vebw2ebpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="vxbzxrbzv wm-shadow"/><path class="jg2phknxd"/><path class="cd7ilpydv"/><path class="ej6gyqbig"/><path class="tcb1azdwy wm-shine"/><path class="vebw2ebpb wm-deco"/></g>`,
		"fallback": "withicons-sticker:arrow-big-down",
	});
}

export default Component;
