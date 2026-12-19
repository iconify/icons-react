import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/d/d84arobgu.css';
import '../../css/k/k82e0djgd.css';
import '../../css/l/lo4rgt76b.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGLpsyvcCt"><use href="#SVGCG1FQb6V"/></clipPath><clipPath id="SVGgT4zzcBx"><use href="#SVGR8yKeeKu"/></clipPath><path id="SVGCG1FQb6V" class="d84arobgu"/><path id="SVGR8yKeeKu" class="k82e0djgd"/></defs><g class="fmi-accent"><use href="#SVGCG1FQb6V" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGCG1FQb6V"/><g clip-path="url(#SVGLpsyvcCt)"><use stroke="url(#SVGVEkIfdet)" href="#SVGCG1FQb6V" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGR8yKeeKu" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGR8yKeeKu"/><g clip-path="url(#SVGgT4zzcBx)"><use stroke="url(#SVGVEkIfdet)" href="#SVGR8yKeeKu" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:js",
	});
}

export default Component;
