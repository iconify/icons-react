import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vke68c7du.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kvvbp8bgm.css';
import '../../css/b/bs2psrvfe.css';
import '../../css/g/guws6b17h.css';
import '../../css/m/m4n4zgbbs.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGUnvd5cTb" clipPathUnits="userSpaceOnUse"><path class="vke68c7du"/></clipPath><mask id="SVGPAUoieKX" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kvvbp8bgm"/></mask></defs><g mask="url(#SVGPAUoieKX)"><path class="bs2psrvfe"/></g><path class="guws6b17h"/><g clip-path="url(#SVGUnvd5cTb)"><path class="m4n4zgbbs"/></g></g>`,
		"fallback": "kubai-duotone:thermos",
	});
}

export default Component;
