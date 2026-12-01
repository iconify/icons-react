import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/a/aavx29b-o.css';
import '../../css/v/vlov_9b6e.css';
import '../../css/z/zfxu3bbwi.css';
import '../../css/x/xndbn9b9a.css';
import '../../css/e/ezkx_bcex.css';
import '../../css/u/unp3_s9kb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="aavx29b-o"/><path class="vlov_9b6e"/><path class="zfxu3bbwi"/><circle class="xndbn9b9a"/><circle class="ezkx_bcex"/><path class="unp3_s9kb"/></g>`,
		"fallback": "circle-flags:mn",
	});
}

export default Component;
