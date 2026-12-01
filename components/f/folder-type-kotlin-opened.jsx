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
		"content": `<style>.jo65brbjh {
  fill: var(--svg-color--f90, #f90);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.n3q_dkbtv {
  d: path("M30 30H2V2h28L15.71 15.8z");
}

.qea20536a {
  stop-color: var(--svg-color--e44857, #e44857);
}

.u1ts3dbke {
  stop-color: var(--svg-color--c711e1, #c711e1);
}

.x0pgvwbnn {
  fill: var(--svg-color--f90, #f90);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.z2w67ghwc {
  stop-color: var(--svg-color--7f52ff, #7f52ff);
}
</style><defs><radialGradient id="SVGhaxaPWsg" cx="0" cy="0" r="1" gradientTransform="matrix(-28 0 0 -28 30 2)" gradientUnits="userSpaceOnUse"><stop offset="0" class="qea20536a"/><stop offset=".5" class="u1ts3dbke"/><stop offset="1" class="z2w67ghwc"/></radialGradient></defs><path class="jo65brbjh"/><path class="x0pgvwbnn"/><path fill="url(#SVGhaxaPWsg)" transform="translate(10.61 10.61)scale(.64286)" class="n3q_dkbtv"/>`,
		"fallback": "vscode-icons:folder-type-kotlin-opened",
	});
}

export default Component;
