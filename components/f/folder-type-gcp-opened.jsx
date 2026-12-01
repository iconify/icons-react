import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.actk9bbrg {
  fill: var(--svg-color--34a853, #34a853);
  d: path("M12.64 29.87h5.21v-4.18h-5.21a3 3 0 0 1-1.08-.23l-.73.22l-2.1 2.1l-.18.72a6.7 6.7 0 0 0 4.09 1.36");
}

.clhaayb-g {
  fill: var(--svg-color--ea4335, #ea4335);
  d: path("M21.13 15.9h.73l2.09-2.09l.1-.88A9.38 9.38 0 0 0 8.8 17.5a1 1 0 0 1 .73-.04l4.17-.7s.22-.34.33-.32a5.2 5.2 0 0 1 7.12-.54Z");
}

.go7o2gbqy {
  fill: var(--svg-color--fbbc05, #fbbc05);
  d: path("M12.64 16.33a6.78 6.78 0 0 0-4.1 12.15l3.03-3.02A2.6 2.6 0 1 1 15.02 22l3.02-3a6.8 6.8 0 0 0-5.4-2.66");
}

.mtk0wcyfp {
  fill: var(--svg-color--d17dcd, #d17dcd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.myi0mumam {
  fill: var(--svg-color--4285f4, #4285f4);
  d: path("M26.92 17.5a9.4 9.4 0 0 0-2.83-4.56l-2.93 2.92a5.2 5.2 0 0 1 1.9 4.13v.52a2.6 2.6 0 0 1 0 5.22h-5.2l-.52.52v3.13l.52.52h5.2a6.78 6.78 0 0 0 3.86-12.4");
}

.v5dn4or1p {
  fill: var(--svg-color--d17dcd, #d17dcd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="mtk0wcyfp"/><path class="v5dn4or1p"/><path class="clhaayb-g"/><path class="myi0mumam"/><path class="actk9bbrg"/><path class="go7o2gbqy"/>`,
		"fallback": "vscode-icons:folder-type-gcp-opened",
	});
}

export default Component;
