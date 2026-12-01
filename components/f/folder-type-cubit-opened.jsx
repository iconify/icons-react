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
		"content": `<style>.axchq5c7a {
  fill: var(--svg-color--82eddf, #82eddf);
  d: path("m14.09 15.48l7.55 4.55v9.1l-7.55-4.55Z");
}

.bzc1hmbew {
  fill: var(--svg-color--7bc0db, #7bc0db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ewp00mbou {
  fill: var(--svg-color--00d3b9, #00d3b9);
  d: path("m29.19 15.48l-7.55 4.55v9.1l7.55-4.55Z");
}

.f1v-wvr9m {
  fill: var(--svg-color--00d3b9, #00d3b9);
  d: path("m24.09 18.54l-2.45 1.49v2.96l2.45-1.48Z");
}

.h5yo6l8yj {
  fill: var(--svg-color--0084c1, #0084c1);
  d: path("m19.2 18.54l2.44-1.48l2.45 1.48l-2.45 1.49Z");
}

.nc4nr8nom {
  fill: var(--svg-color--82eddf, #82eddf);
  d: path("m19.2 18.54l2.44 1.49v2.96L19.2 21.5Z");
}

.pdqt0tb7n {
  d: path("m21.64 14.1l4.95 2.96V23l-4.95 2.96L16.69 23v-5.93Z");
}

.po8l4lbuu {
  fill: var(--svg-color--0084c1, #0084c1);
  d: path("m14.09 15.48l7.55-4.55l7.55 4.55l-7.55 4.55Z");
}

.r4yqi09fa {
  fill: var(--svg-color--7bc0db, #7bc0db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.z2xwd7bpc {
  d: path("m21.64 10.19l8.22 4.92v9.83l-8.22 4.92l-8.21-4.92v-9.83Z");
}
</style><path class="r4yqi09fa"/><path class="bzc1hmbew"/><path class="z2xwd7bpc"/><path class="axchq5c7a"/><path class="ewp00mbou"/><path class="po8l4lbuu"/><path class="pdqt0tb7n"/><path class="nc4nr8nom"/><path class="f1v-wvr9m"/><path class="h5yo6l8yj"/>`,
		"fallback": "vscode-icons:folder-type-cubit-opened",
	});
}

export default Component;
